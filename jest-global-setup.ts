export default () => {
  const env = { NODE_ENV: 'production', NODE_CONFIG_ENV: 'test' }
  for (const key in env) {
    // @ts-ignore
    process.env[key] = env[key] as any
  }
}
