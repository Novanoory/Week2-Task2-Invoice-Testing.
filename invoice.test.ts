
import { describe, it, expect } from "vitest";
import { calculateInvoice } from "./invoice.ts";

describe("calculateInvoice", () => {

    // Test 1: Normal invoice
    it("should calculate subtotal, discount, tax and total", () => {
        const items = [
            { name: "Keyboard", price: 2000, quantity: 2 },
            { name: "Mouse", price: 1000, quantity: 1 }
        ];

        const result = calculateInvoice(items, 10, 5);

        expect(result).toEqual({
            subtotal: 5000,
            discountAmount: 500,
            taxAmount: 225,
            total: 4725
        });
    });

    // Test 2: Empty items
    it("should handle an empty items array", () => {
        const result = calculateInvoice([], 10, 5);

        expect(result.total).toBe(0);
    });

    // Test 3: Zero discount
    it("should calculate invoice without discount", () => {
        const items = [
            { name: "Mouse", price: 1000, quantity: 2 }
        ];

        const result = calculateInvoice(items, 0, 5);

        expect(result.subtotal).toBe(2000);
        expect(result.discountAmount).toBe(0);
        expect(result.taxAmount).toBe(100);
        expect(result.total).toBe(2100);
    });

    // Test 4: Zero tax
    it("should calculate invoice without tax", () => {
        const items = [
            { name: "Keyboard", price: 2000, quantity: 1 }
        ];

        const result = calculateInvoice(items, 10, 0);

        expect(result.total).toBe(1800);
    });

    // Test 5: Negative price
    it("should reject a negative price", () => {
        const items = [
            { name: "Mouse", price: -1000, quantity: 1 }
        ];

        expect(() => calculateInvoice(items, 10, 5))
            .toThrow();
    });

    // Test 6: Negative quantity
    it("should reject negative quantity", () => {
        const items = [
            { name: "Mouse", price: 1000, quantity: -2 }
        ];

        expect(() => calculateInvoice(items, 10, 5))
            .toThrow();
    });

    // Test 7: Discount greater than 100
    it("should reject discount above 100%", () => {
        const items = [
            { name: "Mouse", price: 1000, quantity: 1 }
        ];

        expect(() => calculateInvoice(items, 150, 5))
            .toThrow();
    });

    // Test 8: Very large values
    it("should handle very large values", () => {
        const items = [
            { name: "Computer", price: 1000000, quantity: 1000 }
        ];

        const result = calculateInvoice(items, 0, 0);

        expect(result.total).toBe(1000000000);
    });
    

    //Extra Cases
    //Test:9 (if 100% discount)
    it("should handle 100% discount", () =>{
        const items = [{
            price:500, quantity:2 
        }];

        const result = calculateInvoice(items, 100, 2);
        
        expect(result.subtotal).toBe(1000);
        expect(result.discountAmount).toBe(1000);
        expect(result.taxAmount).toBe(0);
        expect(result.total).toBe(0);

    })

     //Test:10 (Zero tax and zero discount)
      it("should handle zero discount and zero tax", () => {
    const items = [{ price: 200, quantity: 2 }];

    const result = calculateInvoice(items, 0, 0);

    expect(result.subtotal).toBe(400);
    expect(result.total).toBe(400);
   });

     //test:11 (reject negative quantity)
     it("reject negative quantity", ()=>{
        const items = [{
            price:200, quantity: -2
        }];
      
        expect(()=>calculateInvoice(items, 0 , 0))
        .toThrow("Quantity must be greater than zero")
     })

    //test:12 (reject invalid price)
    it("reject invalid price", ()=>{
        const items = [{
            price:NaN, quantity:2
        }];

        expect(()=>calculateInvoice(items, 0 , 0))
        .toThrow("Price cannot be negative or invalid")
    })

    //test:13 (handle multiple product correctly)
    it("handle multiple product", ()=>{
        const items = [
            { price:100, quantity:2},
            { price:200 , quantity:1},
            {price:50, quantity:4}
        ]
        const result = calculateInvoice(items, 10, 5);
        expect(result.subtotal).toBe(600);
        expect(result.discountAmount).toBe(60);
        expect(result.taxAmount).toBe(27);
        expect(result.total).toBe(567);
    })
  
    

});

