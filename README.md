# School Canteen Ordering System

This project is a web application for a school canteen ordering system that allows students to log in, order food online, and manage their e-wallets. The application also provides separate interfaces for canteen owners and admins to manage orders and users.

## Features

### Student Features
- User authentication (login/register)
- E-wallet management
  - View current balance
  - Top-up via QRIS
  - Send/request money with PIN verification
- Food ordering system
  - Add food items to cart
  - View order status and history
- Notifications for order updates and transactions

### Canteen Owner Features
- Dashboard to view incoming orders
- Update stock and prices for menu items

### Admin Features
- User management (view all users)
- Menu item management (add, edit, delete)
- Transaction management (view all transactions)

## Technologies Used
- **Frontend**: Next.js, React
- **Styling**: Tailwind CSS
- **Backend**: Supabase (for authentication and database)

## Setup Instructions
1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd school-canteen-system
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env.local` file based on the `.env.local.example` and add your Supabase API keys.
5. Run the development server:
   ```bash
   npm run dev
   ```

## Directory Structure
```
school-canteen-system
├── src
│   ├── app
│   ├── components
│   ├── lib
│   ├── hooks
│   └── styles
├── .env.local.example
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
└── tsconfig.json
```

## License
This project is licensed under the MIT License.