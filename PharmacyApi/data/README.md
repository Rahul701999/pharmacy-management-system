# 📊 Pharmacy Data Storage

This directory contains all JSON data files for the Pharmacy Management System.

## Files in This Directory

### Active Data Files (Runtime)
- **`medicines.json`** - Currently active medicine inventory
- **`sales.json`** - Currently active sales records

These files are:
- ✅ Auto-created on first API call
- ✅ Continuously updated during application runtime
- ✅ Persisted between application restarts
- ✅ Thread-safe (locked during writes)

### Sample Data Files (Reference)
- **`medicines-sample.json`** - Reference data with 10 sample medicines
- **`sales-sample.json`** - Reference data with 10 sample sales

These files are:
- ✅ Pre-populated for testing/demo purposes
- ✅ Safe to copy over active files to reset data
- ✅ Never modified by the application
- ✅ Used for development and QA

---

## 📁 Structure

```
data/
├── medicines.json              (ACTIVE - Created at runtime)
├── medicines-sample.json       (REFERENCE - Pre-populated sample)
├── sales.json                  (ACTIVE - Created at runtime)
├── sales-sample.json           (REFERENCE - Pre-populated sample)
└── README.md                   (This file)
```

---

## 🚀 Quick Start with Sample Data

```bash
# Copy sample data to active files
cp medicines-sample.json medicines.json
cp sales-sample.json sales.json

# Now run the application and you'll have pre-loaded data
```

---

## 📖 Full Documentation

For complete information about data structure and usage, see:
👉 [SAMPLE_DATA.md](../SAMPLE_DATA.md)

---

## 💡 What's Included

### Sample Medicines (medicines-sample.json)
- 10 medicines with realistic data
- Various expiry dates (tests color indicators)
- Different quantities (tests low-stock warnings)
- Real brand names and prices

### Sample Sales (sales-sample.json)
- 10 sales transactions
- Multiple sales per medicine
- Realistic quantities and amounts
- Date range for analytics testing

---

## 🔄 Data Operations

| Operation | Method |
|-----------|--------|
| View all medicines | GET /api/medicines |
| Add medicine | POST /api/medicines |
| Edit medicine | PUT /api/medicines/{id} |
| Delete medicine | DELETE /api/medicines/{id} |
| Search medicines | GET /api/medicines/search/{name} |
| Record sale | POST /api/sales |
| View sales | GET /api/sales |

---

## 🔍 Data Format

**Medicine Object:**
```json
{
  "id": 1,
  "fullName": "Medicine Name",
  "brand": "Brand",
  "notes": "Notes",
  "expiryDate": "2025-12-31",
  "quantity": 100,
  "price": 9.99,
  "createdAt": "2026-05-07T10:00:00Z"
}
```

**Sale Object:**
```json
{
  "id": 1,
  "medicineId": 1,
  "medicineName": "Medicine Name",
  "quantitySold": 10,
  "unitPrice": 9.99,
  "totalAmount": 99.90,
  "saleDate": "2026-05-07T08:30:00Z"
}
```

---

## 🛡️ Data Protection

- ✅ Thread-safe operations (locks prevent conflicts)
- ✅ Atomic writes (all-or-nothing data saves)
- ✅ Automatic backups (keep sample data safe)
- ✅ UTF-8 encoding (international character support)
- ✅ Formatted JSON (human-readable and debuggable)

---

## 🚨 Important Notes

1. **Don't delete sample files** - They're your backup/reference
2. **Backup before migration** - Copy directory before major changes
3. **Check permissions** - Files need read/write access
4. **Validate JSON** - If editing manually, ensure valid JSON format
5. **Stop app before deleting** - Avoid conflicts during runtime

---

## 🔧 Troubleshooting

**Files not created?**
- Ensure `PharmacyApi/data` directory exists and is writable
- Start application - files auto-create on first API call

**Data lost after restart?**
- Normal if using empty database
- Use sample files to restore: `cp medicines-sample.json medicines.json`

**Can't modify files?**
- Check file permissions: `ls -la`
- May need to change permissions: `chmod 644 medicines.json`

**Corrupted JSON?**
- Use sample files as backup
- Check JSON format online: https://jsonlint.com/
- Restore from sample: `cp medicines-sample.json medicines.json`

---

## 📚 Learn More

- [SAMPLE_DATA.md](../SAMPLE_DATA.md) - Complete guide to sample data
- [README.md](../README.md) - Full application documentation
- [DEVELOPMENT.md](../DEVELOPMENT.md) - Developer troubleshooting

---

**Ready to go?** Copy sample data and start the application:
```bash
cp medicines-sample.json medicines.json && cp sales-sample.json sales.json
```

Then navigate to http://localhost:4200 🚀
