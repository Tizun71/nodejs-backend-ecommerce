import config from '#configs/env'
import { countConnect } from '#helpers/connect.db'
import mongoose from 'mongoose'

const mongodbConnectString = `mongodb://${config.db.host}:${config.db.port}/${config.db.name}`

class Database {
    static instance: Database

    constructor() {
        this._connect()
    }

    _connect() {
        mongoose
            .connect(mongodbConnectString, {
                maxPoolSize: 50,
            })
            .then((_) => {
                console.log(`Connected MongoDB Success`, countConnect())
            })
            .catch((err) => console.log(`Error Connect!`, err))
    }

    static getInstance() {
        if (!Database.instance) {
            Database.instance = new Database()
        }
        return Database.instance
    }
}

const instanceMongoDB = Database.getInstance()
export default instanceMongoDB
