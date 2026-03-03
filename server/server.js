const express = require('express')
const axios = require('axios')
const cors = require('cors')
require('dotenv').config()

const app = express()
app.use(cors())

const USER_AGENT = 'TripPlanner/1.0 (student project)'

const geocodeLocation = async (location) => {
  const url = 'https://nominatim.openstreetmap.org/search'
  const params = { q: location, format: 'json', limit: 1 }
  const r = await axios.get(url, {
    params,
    headers: { 'User-Agent': USER_AGENT },
  })
  if (!r.data || r.data.length === 0) return null
  const { lat, lon, display_name } = r.data[0]
  return { lat: Number(lat), lon: Number(lon), display_name }
}

const fetchHotelsFromOverpass = async (lat, lon) => {
  const radiusMeters = 15000
  const query = `[
    out:json][timeout:25];
    (
      node["tourism"="hotel"](around:${radiusMeters},${lat},${lon});
      way["tourism"="hotel"](around:${radiusMeters},${lat},${lon});
      relation["tourism"="hotel"](around:${radiusMeters},${lat},${lon});
    );
    out center 20;
  `

  const r = await axios.post('https://overpass-api.de/api/interpreter', query, {
    headers: { 'User-Agent': USER_AGENT, 'Content-Type': 'text/plain' },
  })

  const elements = r.data?.elements || []
  return elements
    .map((el) => {
      const name = el.tags?.name || 'Hotel'
      const addressParts = [
        el.tags?.['addr:housenumber'],
        el.tags?.['addr:street'],
        el.tags?.['addr:city'],
        el.tags?.['addr:state'],
      ].filter(Boolean)
      const address = addressParts.join(' ') || el.tags?.['addr:full'] || ''
      const center = el.center || { lat: el.lat, lon: el.lon }
      return {
        name,
        address,
        lat: center?.lat,
        lon: center?.lon,
        source: 'OSM/Overpass',
      }
    })
    .filter((h) => h.lat && h.lon)
}

const fetchLocationPhotos = async (location) => {
  const url = 'https://en.wikipedia.org/w/api.php'
  const params = {
    action: 'query',
    format: 'json',
    generator: 'search',
    gsrsearch: `${location} travel`,
    gsrlimit: 6,
    prop: 'pageimages',
    piprop: 'thumbnail',
    pithumbsize: 800,
  }

  const r = await axios.get(url, { params, headers: { 'User-Agent': USER_AGENT } })
  const pages = r.data?.query?.pages || {}
  return Object.values(pages)
    .map((p) => ({
      title: p.title,
      imageUrl: p.thumbnail?.source,
      pageId: p.pageid,
    }))
    .filter((p) => p.imageUrl)
}

app.get('/api/searchHotels', async (req, res) => {
  const { location = 'Mammoth' } = req.query

  try {
    const geo = await geocodeLocation(location)
    if (!geo) return res.status(404).json({ error: 'Location not found' })

    const hotels = await fetchHotelsFromOverpass(geo.lat, geo.lon)
    res.json({ location: geo.display_name, hotels })
  } catch (err) {
    console.error(err.response?.data || err.message)
    res.status(500).json({ error: 'Hotel fetch failed' })
  }
})

app.get('/api/locationPhotos', async (req, res) => {
  const { location = 'Mammoth' } = req.query

  try {
    const photos = await fetchLocationPhotos(location)
    res.json({ location, photos })
  } catch (err) {
    console.error(err.response?.data || err.message)
    res.status(500).json({ error: 'Photo fetch failed' })
  }
})

const fetchRestaurantsFromOverpass = async (lat, lon) => {
  const radiusMeters = 15000
  const query = `[
    out:json][timeout:25];
    (
      node["amenity"="restaurant"](around:${radiusMeters},${lat},${lon});
      way["amenity"="restaurant"](around:${radiusMeters},${lat},${lon});
      relation["amenity"="restaurant"](around:${radiusMeters},${lat},${lon});
    );
    out center 30;
  `

  const r = await axios.post('https://overpass-api.de/api/interpreter', query, {
    headers: { 'User-Agent': USER_AGENT, 'Content-Type': 'text/plain' },
  })

  const elements = r.data?.elements || []
  return elements
    .map((el) => {
      const name = el.tags?.name || 'Restaurant'
      const cuisineTypes = el.tags?.cuisine?.split(';') || []
      const addressParts = [
        el.tags?.['addr:housenumber'],
        el.tags?.['addr:street'],
        el.tags?.['addr:city'],
      ].filter(Boolean)
      const address = addressParts.join(' ') || ''
      const center = el.center || { lat: el.lat, lon: el.lon }
      return {
        id: el.id,
        name,
        location: { address1: address },
        categories: cuisineTypes.map(c => ({ title: c })),
        lat: center?.lat,
        lon: center?.lon,
        source: 'OSM/Overpass',
        image_url: 'https://via.placeholder.com/300x180?text=Restaurant',
      }
    })
    .filter((r) => r.lat && r.lon)
}

app.get('/api/searchRestaurants', async (req, res) => {
  const { location = 'Mammoth' } = req.query

  try {
    const geo = await geocodeLocation(location)
    if (!geo) return res.status(404).json({ error: 'Location not found' })

    const restaurants = await fetchRestaurantsFromOverpass(geo.lat, geo.lon)
    res.json({ location: geo.display_name, businesses: restaurants })
  } catch (err) {
    console.error(err.response?.data || err.message)
    res.status(500).json({ error: 'Restaurant fetch failed' })
  }
})

const port = process.env.PORT || 5000
app.listen(port, () => console.log(`Hotel proxy running on http://localhost:${port}`))
