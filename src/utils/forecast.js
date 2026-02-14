const request = require('request')

const forecast = (latitude, lognitude, callback) => {
  const url =
    'https://api.weatherstack.com/current?access_key=1919aa3dd93a30cd132b21bb1f85180d&query=' +
    latitude +
    ',' +
    lognitude +
    '&units=f'

  request({ url, json: true }, (error, {body}) => {
    if (error) {
      callback('no internet', undefined)
    } else if (body.error) {
      callback('unable to find please try again', undefined)
    } else {
      callback(undefined, {
        temperature: body.current.temperature,
        feelsLike: body.current.feelslike,
        description: body.current.weather_descriptions[0]
      })
    }
  })
}

module.exports = forecast
