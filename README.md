# Pharmacy Management System

A comprehensive Single Page Application for managing medicines and sales records built with Angular 17, .NET 8, and Angular Material.

## Features

✅ **Medicine Management**
- View list of all medicines in a grid format
- Add new medicines with details (name, brand, quantity, price, expiry date, notes)
- Search medicines by name (Good to have feature)
- Delete medicines from inventory
- Color indicators for stock status:
  - **Red background**: Medicines expiring within 30 days
  - **Yellow background**: Medicines with stock less than 10 units

✅ **Sales Management**
- Record medicine sales transactions
- Automatic inventory quantity update on sale
- View sales history with timestamps
- Sales analytics (total sales, total units sold)

✅ **User Interface**
- Responsive design with Material Design components
- Intuitive navigation with tabs
- Form validation and error handling
- Loading indicators and empty states

## Tech Stack

**Backend:**
- .NET 8
- ASP.NET Core Web API
- JSON file-based data storage
- CORS enabled for frontend communication

**Frontend:**
- Angular 17
- Angular Material
- TypeScript
- Standalone components with routing
- Reactive forms

## Prerequisites

- .NET 8 SDK
- Node.js (v18 or higher)
- npm (v9 or higher)
- A modern web browser

## Installation & Setup

### Backend Setup (.NET 8)

1. Navigate to the PharmacyApi directory:
   ```bash
   /PharmacyProject/PharmacyApi
   ```

2. Restore NuGet packages:
   ```bash
   dotnet restore
   ```

3. Build the project:
   ```bash
   dotnet build
   ```

4. Run the API server:
   ```bash
   dotnet run
   ```
   The API will start at: `http://localhost:5195`

### Frontend Setup (Angular 17)

1. Navigate to the PharmacyUI directory:
   ```bash
   /PharmacyProject/PharmacyUI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   ng serve
   ```
   or
   ```bash
   npm start
   ```

4. Open your browser and navigate to: `http://localhost:4200`

## API Endpoints

### Medicines API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/medicines` | Get all medicines |
| GET | `/api/medicines/{id}` | Get medicine by ID |
| GET | `/api/medicines/search/{name}` | Search medicines by name |
| POST | `/api/medicines` | Add new medicine |
| PUT | `/api/medicines/{id}` | Update medicine |
| DELETE | `/api/medicines/{id}` | Delete medicine |

### Sales API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/sales` | Get all sales |
| GET | `/api/sales/medicine/{medicineId}` | Get sales by medicine |
| POST | `/api/sales` | Record a sale |

## Data Model

### Medicine
```typescript
{
  id: number;
  fullName: string;
  notes: string;
  expiryDate: Date;
  quantity: number;
  price: number; // 2 decimal places
  brand: string;
  createdAt: Date;
}
```

### Sale
```typescript
{
  id: number;
  medicineId: number;
  medicineName: string;
  quantitySold: number;
  unitPrice: number;
  totalAmount: number;
  saleDate: Date;
}
```

## Data Storage

- Data is stored in JSON files on the server
- Location: `PharmacyApi/data/medicines.json` and `PharmacyApi/data/sales.json`
- Files are automatically created on first run

## Usage Guide

### Adding a Medicine

1. Click the **"Add Medicine"** button in the top navigation
2. Fill in all required fields:
   - Medicine Name
   - Brand
   - Expiry Date
   - Quantity
   - Price (USD)
3. Optionally add notes
4. Click **"Add"** button

### Viewing Medicines

1. Navigate to the **"Medicines"** tab
2. View all medicines in a table format
3. Check the status indicators for expiry and stock levels
4. Use the search box to filter by medicine name

### Recording a Sale

1. Navigate to the **"Sales"** tab
2. Select a medicine from the dropdown
3. Enter the quantity to sell
4. Unit price auto-fills from the medicine details
5. Review the total amount
6. Click **"Record Sale"**
7. Inventory is automatically updated

## Color Indicators

The system uses color coding for quick visual reference:

| Color | Meaning | Condition |
|-------|---------|-----------|
| **Red** | Expiring Soon | Expiry date < 30 days |
| **Yellow** | Low Stock | Quantity < 10 units |
| **White** | In Stock | Normal stock level |

## Troubleshooting

### API Connection Issues
- Ensure the .NET backend is running on `https://localhost:5195`
- Check CORS settings in Program.cs
- Verify network connectivity

### Data Not Loading
- Check browser console for errors
- Verify API endpoints in the services
- Ensure JSON data files exist in the data folder

### Form Submission Errors
- Validate all required fields are filled
- Check for quantity availability before recording sales
- Ensure price is in correct format (2 decimal places)

## Development Notes

- The application uses standalone Angular components
- CORS is configured to allow requests from `http://localhost:4200`
- Date format is ISO 8601 (YYYY-MM-DD) for storage and display
- All API responses include proper error handling

## Future Enhancements

- User authentication and authorization
- Database integration (SQL Server)
- Advanced analytics and reports
- Barcode scanning for medicines
- Multi-user support with role-based access
- Mobile app version

## License

This project is developed for ABC Pharmacy as per requirements.

## Support

For issues or questions, please contact the development team.
