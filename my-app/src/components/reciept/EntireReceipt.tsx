"use client"
import ReceiptItem from "@/components/reciept/ReceiptItem"
import { Button } from "@/components/basics/button"
import { Label } from "@/components/basics/label"
import { useState } from "react"

export default function EntireReceipt() {
    const [items, setItems] = useState([{ id: 1, name: "example1", price: 4.99 }, { id: 2, name: "example2", price: 9.99 }]);
    const updateItem = (id: number, field: string, value: string | number) => {
        setItems((prevItems) => prevItems.map((item) => item.id === id ? { ...item, [field]: value } : item));
    };

    return (
        <section className="p-6">
            <h2 className="text-2xl font-bold mb-4">
                The Receipt
            </h2>

            <div className="rounded-xl border">
                <div className="flex justify-between border-b p-4">
                    <span className="w-1/2">
                        <Label className="font-bold"> Item Name </Label>
                    </span>
                    <span className="w-1/4">
                        <Label className="font-bold"> Price </Label>
                    </span>


                </div>

                {items.map((item) => (
                    <div key={item.id}>
                        <ReceiptItem key={item.id} name={item.name} price={item.price} onChange={(field, value) => updateItem(item.id, field, value)} />
                    </div>
                ))
                }

                <div className="flex justify-center px-6 py-3">
                    <Button>+ Add Item</Button>
                </div>

            </div>

        </section >
    )
}
