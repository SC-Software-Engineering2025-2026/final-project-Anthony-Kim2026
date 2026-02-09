export function mockYelpService() {
  const hotels = [
    { name: 'Seaside Hotel', price: 120, rating: 4.5, image_url: '' },
    { name: 'Central Inn', price: 90, rating: 4.0, image_url: '' },
    { name: 'Mountain Lodge', price: 150, rating: 4.7, image_url: '' },
    { name: 'City Suites', price: 110, rating: 4.2, image_url: '' },
    { name: 'Budget Stay', price: 70, rating: 3.8, image_url: '' },
  ]

  return new Promise((resolve) => {
    setTimeout(() => resolve(hotels), 1000)
  })
}
