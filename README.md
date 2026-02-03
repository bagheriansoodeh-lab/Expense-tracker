# Personal Expense Tracker

A simple web-based expense tracking application that helps users manage their monthly spending and analyze their financial habits.

## Features

- **Manual Expense Entry**: Add expenses with description, amount, category, and date
- **CSV File Upload**: Import bank statements in CSV format
- **Monthly Summaries**: View total spending and expense count for selected months
- **Category Analysis**: Visual breakdown of spending by category with percentage bars
- **Month-to-Month Comparison**: Compare spending across different months
- **Data Persistence**: All data is saved locally in your browser
- **Export Functionality**: Export your expenses to CSV format
- **Responsive Design**: Works on desktop and mobile devices

## Technologies Used

- **HTML5**: Structure and content
- **CSS3**: Styling with modern design (flexbox, grid)
- **JavaScript**: All functionality including data management and analysis
- **LocalStorage**: Client-side data persistence

## How to Use

### Adding Expenses Manually
1. Fill in the expense details (description, amount, category, date)
2. Click "Add Expense" button
3. The expense will be saved and displayed in the list

### Uploading Bank Statement
1. Prepare a CSV file with this format:
   ```
   Date,Description,Amount,Category
   2024-01-15,Grocery Store,45.50,Food
   2024-01-16,Gas Station,30.00,Transport
   ```
2. Click "Choose CSV File" button
3. Select your CSV file
4. Expenses will be automatically imported

### Viewing Analytics
- Use the month filter to view specific months or all time
- Category breakdown shows which categories you spend most on
- Month comparison shows spending trends over time

### Exporting Data
- Click "Export to CSV" to download your expense data
- The CSV file can be opened in Excel or other spreadsheet software

## File Structure

```
expense-tracker/
│
├── index.html          # Main HTML file
├── styles.css          # Styling
├── script.js           # JavaScript functionality
└── README.md           # Documentation
```

## Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. No installation or server required - runs entirely in the browser!

## CSV Format

For importing expenses, your CSV file should follow this format:

```csv
Date,Description,Amount,Category
2024-02-01,Coffee Shop,4.50,Food
2024-02-02,Uber Ride,15.00,Transport
```

- **Date**: YYYY-MM-DD format
- **Description**: Text description of the expense
- **Amount**: Numerical value (decimals allowed)
- **Category**: One of: Food, Transport, Shopping, Entertainment, Bills, Health, Other

## Features Demonstrated

This project demonstrates the following programming concepts:

1. **DOM Manipulation**: Dynamic content creation and updates
2. **Event Handling**: Form submissions, file uploads, user interactions
3. **Data Management**: CRUD operations (Create, Read, Update, Delete)
4. **Local Storage**: Persistent data storage in the browser
5. **File Processing**: CSV parsing and generation
6. **Data Analysis**: Aggregation, filtering, and comparison
7. **Responsive Design**: Mobile-friendly layout
8. **User Experience**: Form validation, confirmation dialogs, feedback

## Future Enhancements

Potential features that could be added:
- Budget setting and tracking
- Expense search functionality
- Charts and graphs for visual analysis
- Recurring expense tracking
- Multi-currency support
- Data backup and restore

## Browser Compatibility

Works in all modern browsers:
- Chrome
- Firefox
- Safari
- Edge

## License

This project is open source and available for educational purposes.

## Author

Created as a portfolio project for Master's in Computer Science application.

---

**Note**: All data is stored locally in your browser. Clearing browser data will delete your expenses.
