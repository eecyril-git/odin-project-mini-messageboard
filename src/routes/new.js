// newsRouter.post("/", (req, res) => {
//   // messages.push({
//   //   text: req.body.messageText,
//   //   user: req.body.messageUser,
//   //   added: new Date(),
//   // })
//   // res.redirect("/")
// })

// module.exports = newsRouter
const { Router } = require("express")
const newsRouter = Router()

// FIX: Corrected relative path to look in the same folder
const { messages } = require("./index.js")

newsRouter.get("/", (req, res) => {
  res.render("form")
})

newsRouter.post("/", (req, res) => {
  messages.push({
    text: req.body.messageText,
    user: req.body.messageUser,
    added: new Date(),
  })
  res.redirect("/")
})

module.exports = newsRouter
