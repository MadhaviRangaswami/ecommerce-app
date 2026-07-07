import pandas as pd

# Load the dataset
data = pd.read_csv("sales_data.csv")

print("\n========== SALES DATA ==========\n")
print(data)

# Total number of orders
print("\nTotal Orders:", len(data))

# Total quantity sold
print("\nTotal Quantity Sold:", data["Quantity"].sum())

# Total sales amount
data["TotalAmount"] = data["Quantity"] * data["Price"]

print("\nTotal Sales:", data["TotalAmount"].sum())

# Average product price
print("\nAverage Product Price:", data["Price"].mean())

# Maximum price
print("\nHighest Product Price:", data["Price"].max())

# Minimum price
print("\nLowest Product Price:", data["Price"].min())

# Highest selling product
highest = data.loc[data["TotalAmount"].idxmax()]

print("\nHighest Selling Product")
print(highest)

# Sales by city
print("\nSales by City")
print(data.groupby("City")["TotalAmount"].sum())

# Sales by category
print("\nSales by Category")
print(data.groupby("Category")["TotalAmount"].sum())