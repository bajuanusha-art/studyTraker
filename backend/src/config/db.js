import 'dotenv/config'
import mongoose from 'mongoose'

async function connectDB() {
  const mongoUri = (process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/study-app').trim()

  if (!mongoUri) {
    throw new Error('MONGO_URI is not defined')
  }

  // strictQuery=true helps avoid ambiguous query behavior.
  mongoose.set('strictQuery', true)

  // Open one shared MongoDB connection for the entire app.
  await mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
  })

  const maskedUri = mongoUri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@')
  console.log(`MongoDB connected to ${maskedUri}`)
}

export default connectDB