const request = require('request')

const geocode = (address, callback) => {
  const url =
    'https://api.mapbox.com/geocoding/v5/mapbox.places/' +
    encodeURIComponent(address) +
    '.json?access_token=pk.eyJ1IjoiZmFyZTEiLCJhIjoiY21reTQ1ZjdyMDJ6cTNkcXZxNGdoNWc5MSJ9.rTATRw3PQPs4T4YeaI6nTw&limit=1'

  request({ url, json: true }, (error, {body}) => {
    if (error) {
      callback('unable to connect', undefined)
    } else if (body.features.length === 0) {
      callback('unable to find location', undefined)
    } else {
      callback(undefined, {
        latitude: body.features[0].center[1],
        lognitude: body.features[0].center[0],
        location: body.features[0].place_name
      })
    }
  })
}

module.exports = geocode
