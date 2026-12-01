import 'dotenv/config'

const required = (name: string) => {
    const value = process.env[name]
    if (!value) throw new Error(`Missing environment variable: ${name}`)
    return value
}

const development = () => ({
    app: {
        port: Number(required('DEV_APP_PORT')),
    },
    db: {
        host: required('DEV_DB_HOST'),
        port: Number(required('DEV_DB_PORT')),
        name: required('DEV_DB_NAME'),
    },
})

const production = () => ({
    app: {
        port: Number(required('PROD_APP_PORT')),
    },
    db: {
        host: required('PROD_DB_HOST'),
        port: Number(required('PROD_DB_PORT')),
        name: required('PROD_DB_NAME'),
    },
})

const NODE_ENV = process.env.NODE_ENV || 'development'

const config = NODE_ENV === 'production' ? production() : development()

export const env = { NODE_ENV, PORT: config.app.port }

export default config
