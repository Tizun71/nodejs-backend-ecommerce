import mongoose from 'mongoose'
import os from 'os'

const _SECONDS = 5000

const countConnect = () => {
    return mongoose.connections.length
}

const checkOverload = () => {
    setInterval(() => {
        const numConnection = countConnect()
        const numCores = os.cpus().length
        const memoryUsage = process.memoryUsage().rss

        // Example maximum number of connections based on CPU cores
        const maxConnections = numCores * 5

        if (numConnection > maxConnections) {
            console.warn(`Connection overload detected!`)
        }
    }, _SECONDS)
}

export { countConnect, checkOverload }
