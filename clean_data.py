import pandas as pd
import numpy as np
import argparse
import os

def clean_data(input_file, output_file):
    print(f"Loading data from {input_file}...")
    try:
        # Load the raw dataset
        df = pd.read_csv(input_file)
    except FileNotFoundError:
        print(f"Error: Could not find {input_file}. Please ensure the file exists.")
        return
    except Exception as e:
        print(f"Error loading file: {e}")
        return

    print("Initial data shape:", df.shape)

    # 1. Remove duplicate rows
    initial_rows = len(df)
    df.drop_duplicates(inplace=True)
    print(f"Removed {initial_rows - len(df)} duplicate rows.")

    # 2. Handle missing values
    # For numerical columns, fill with median. For categorical, fill with 'Unknown'
    for col in df.columns:
        if df[col].dtype in ['int64', 'float64']:
            median_val = df[col].median()
            df[col].fillna(median_val, inplace=True)
        else:
            df[col].fillna('Unknown', inplace=True)
    print("Handled missing values.")

    # 3. Standardize column names (lowercase, replace spaces with underscores)
    df.columns = [col.strip().lower().replace(' ', '_') for col in df.columns]
    print("Standardized column names.")

    # 4. Specific cleaning for website traffic metrics if they exist
    # E.g., converting 'bounce_rate' and 'conversion' strings (like '45.2%') to floats
    for pct_col in ['bounce_rate', 'conversion', 'conversion_rate']:
        if pct_col in df.columns and df[pct_col].dtype == 'object':
            df[pct_col] = df[pct_col].astype(str).str.rstrip('%').astype('float') / 100.0
            print(f"Converted '{pct_col}' from string percentage to float.")

    # Remove commas from visitor counts if needed
    if 'visitors' in df.columns and df['visitors'].dtype == 'object':
        df['visitors'] = df['visitors'].astype(str).str.replace(',', '').astype(int)
        print("Cleaned 'visitors' column.")

    print("Final data shape:", df.shape)

    # Save the cleaned dataset
    try:
        df.to_csv(output_file, index=False)
        print(f"Cleaned data successfully saved to {output_file}")
    except Exception as e:
        print(f"Error saving file: {e}")

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Data Cleaning Automation for Analytics")
    parser.add_argument('--input', type=str, default='raw_traffic_data.csv', help='Path to the raw CSV file')
    parser.add_argument('--output', type=str, default='cleaned_traffic_data.csv', help='Path to save the cleaned CSV file')
    args = parser.parse_args()
    
    clean_data(args.input, args.output)
