const express = require("express")
const app = express()
const path = require("path")

app.set("views", path.join(__dirname, "views"))
app.set("view engine", "ejs")
app.use(express.urlencoded({ extended: true }))

const { indexRouter } = require("./routes/index")
const newRouter = require("./routes/new")

app.use("/", indexRouter)
app.use("/new", newRouter)

app.listen(3000, () => {
  console.log("Example app listening on port 3000!")
})
