import app from '#app'
import { env } from '#configs/env'

const server = app.listen(env.PORT, (error) => {
    if (error) {
        console.error('Server failed to start:', error)
        process.exit(1)
    }

    console.log(`Server is running on port: ${env.PORT} (${env.NODE_ENV})`)
})

const shutdown = () => {
    console.log('Server closed gracefully');

    server.close(() => {
        process.exit(0)
    })
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
