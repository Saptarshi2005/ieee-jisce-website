// PM2 Production Process Manager Configuration for AWS EC2 / Linux VPS
module.exports = {
  apps: [
    {
      name: 'ieee-jisce-backend',
      script: './server/index.cjs',
      instances: 'max',
      exec_mode: 'cluster',
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      env: {
        NODE_ENV: 'development',
        PORT: 3001
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 3001
      }
    }
  ]
};
