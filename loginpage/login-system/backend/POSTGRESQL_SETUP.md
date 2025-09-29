# PostgreSQL Setup Guide

## Step 1: Install PostgreSQL

### Option A: Download PostgreSQL (Recommended for beginners)
1. Go to https://www.postgresql.org/download/windows/
2. Download the Windows installer
3. Run the installer and follow the setup wizard
4. Remember the password you set for the 'postgres' user
5. Make sure to install pgAdmin (database management tool)

### Option B: Use Docker (Advanced)
```bash
docker run --name postgres-db -e POSTGRES_PASSWORD=password -p 5432:5432 -d postgres
```

## Step 2: Create Database

1. Open pgAdmin (comes with PostgreSQL installation)
2. Connect to your PostgreSQL server
3. Right-click on "Databases" → "Create" → "Database"
4. Name it: `login_app`
5. Click "Save"

## Step 3: Update Environment Variables

Add these lines to your `backend/.env` file:

```env
# PostgreSQL Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=login_app
DB_USER=postgres
DB_PASSWORD=your_postgres_password_here

# Keep your existing email configuration
EMAIL_USER=abhayraj3051@gmail.com
EMAIL_PASS=pidmjwrbmaxyigim
```

## Step 4: Test the Setup

1. Run the PostgreSQL server: `node serverPG.js`
2. The server will automatically create the users table
3. Test with your frontend

## Step 5: Database Management

- **pgAdmin**: Visual database management
- **Command line**: `psql -U postgres -d login_app`
- **View tables**: `\dt` (in psql)
- **View users**: `SELECT * FROM users;`

## Troubleshooting

### Connection Issues
- Make sure PostgreSQL service is running
- Check if port 5432 is available
- Verify your password in the .env file

### Permission Issues
- Make sure the postgres user has proper permissions
- Try creating a new user with database privileges

### Port Conflicts
- If port 5432 is busy, change DB_PORT in .env to another port (like 5433)
- Update your PostgreSQL configuration accordingly
