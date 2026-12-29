CREATE Table Products(
    Id BIGSERIAL PRIMARY KEY,
    Name text not null,
    Description text not null DEFAULT '',
    Price_paise BIGINT NOT NULL CHECK (Price_paise > 0),
    Stock INTEGER NOT NULL CHECK(Stock >=0)
);

INSERT INTO Products (Name, Description, Price_paise, Stock)
Values('Keyboard', 'Mechanical keyboard', 249900, 100),
  ('Mouse', 'Wireless mouse', 79900, 100);