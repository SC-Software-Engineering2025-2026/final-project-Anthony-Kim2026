const express = require('express')
const axios = require('axios')
const cors = require('cors')

const app = express()
app.use(cors())

const YELP_API = process.env.YELP_API_KEY

app.get('/api/searchHotels', async (req, res) => {
  if (!YELP_API) return res.status(500).json({ error: 'YELP_API_KEY not configured' })

  const { location = 'Mammoth', price_level } = req.query
  try {
    const url = 'https://api.yelp.com/v3/businesses/search'
    const params = { term: 'hotels', location, limit: 10 }
    if (price_level) params.price = price_level

    const r = await axios.get(url, {
      params,
      headers: { Authorization: `Bearer ${YELP_API}` },
    })
    res.json(r.data)
  } catch (err) {
    console.error(err.response?.data || err.message)
    res.status(500).json({ error: 'Yelp fetch failed' })
  }
})

const port = process.env.PORT || 5000
app.listen(port, () => console.log(`Yelp proxy running on http://localhost:${port}`))
