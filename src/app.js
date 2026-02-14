const path = require("path");
const express = require("express");
const hbs = require("hbs");
const geocode = require('./utils/geocode')
const forecast = require('./utils/forecast')

const app = express();

////
const publicDirectoryPath = path.join(__dirname, "../public");
const viewsPath = path.join(__dirname,"../templates/views")
const partialsPath = path.join(__dirname,"../templates/partials")
///


app.set("view engine", "hbs");
app.set("views", viewsPath);
hbs.registerPartials(partialsPath)


app.use(express.static(publicDirectoryPath));


app.get("/", (req, res) => {
  res.render("index", {
    title: "writer",
    name: "tolstoj"
  });
});

app.get("/about", (req, res) => {
  res.render("about", {
    title: "about me",
    name: "farees"
  });
});

app.get("/help", (req,res) => {
  res.render("help",{
    title:"help me",
    name:"helo mars"
  });
})

app.get("/index",(req,res)=>{
  res.render("index")
})

app.get("/weather", (req, res) => {
  if(!req.query.address){
    return res.send({
      error:" e r r o r "
  });
}
geocode(req.query.address,(error, {latitude,longitude,location} = {})=>{
    if(error){
      return res.send({error:error})
    }
    forecast(latitude, longitude, (error,forecastData)=>{
      if(error){
        return res.send({error})
      }
      res.send({
        forecast:forecastData,
        location,
        address:req.query.address
      })
    })
})
})

app.get("/products",(req,res)=>{
  if(!req.query.search){
      return res.send({
      error:'u must proivde search term'
    })
  }
 
  console.log(req.query.search);
  res.send({
    products:[]
  })
})

app.get("/help/:anything", (req, res) => {
  res.render("404",{
    title:"404",
    name:"babo",
    errorMessage:"help artikl not faund excllent"
  })
});


app.use((req, res) => {
  res.render("404",{
    title:"404",
    name:"aristotel",
    errorMessage:"page not faund"
  })
});





app.listen(3000, () => {
  console.log("server is up on port 3000");
});
