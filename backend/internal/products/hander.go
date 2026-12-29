package products

import (
	"log"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
)

type Product struct {
	ID          int64  `json:"id" db:"id"`
	Name        string `json:"name" db:"name"`
	Description string `json:"description" db:"description"`
	PricePaise  int64  `json:"pricePaise" db:"price_paise"`
	Stock       int    `json:"stock" db:"stock"`
}

func List(db *pgxpool.Pool) gin.HandlerFunc {
	return func(c *gin.Context) {
		rows, _ := db.Query(c.Request.Context(),
			"SELECT id, name, description, price_paise, stock FROM products ORDER BY id")
		items, err := pgx.CollectRows(rows, pgx.RowToStructByName[Product])
		if err != nil {
			log.Println("list products:", err)
			c.JSON(http.StatusInternalServerError, gin.H{"error": "could not load products"})
			return
		}
		c.JSON(http.StatusOK, items)
	}
}
