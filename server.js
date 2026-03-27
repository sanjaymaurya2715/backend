// console.log("Hello server");
import express from 'express'
import cors from 'cors'
import connect_DB from './database/db.js'
import commonRoute from './router/CommonRouter.js'
import userRouter from './router/UserRouter.js'

const serverApp = express()

// Creating server with express
const PORTNUMBER = 3000

serverApp.use(cors()) // middle ware
serverApp.use(express.json()) // middle ware

serverApp.use("/", commonRoute)
serverApp.use("/user", userRouter) // http://localhost:3000/user

connect_DB()

serverApp.listen(PORTNUMBER, () => {
  console.log(`Server is Listening on http://localhost:${PORTNUMBER}`);
})
