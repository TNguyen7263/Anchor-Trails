import { Input } from "@/components/basics/input"
import { Label } from '@/components/basics/label'

type ItemObject = {
    name: string;
    price: number;
    onChange: (field: string, value: string | number) => void;
};

export default function ReceiptItem({ name, price, onChange }: ItemObject) {
    return (
        <div className="flex justify-between border-b p-4">
            <span className="w-1/2">
                <Input
                    type="text"
                    className="border rounded-md p-2"
                    placeholder="Item name"
                    value={name}
                    onChange={(event) => onChange("name", event.target.value)} />
            </span>
            <span className="w-1/4">
                <Input
                    type="number"
                    step="0.01"
                    min="0"
                    className="border rounded-md p-2"
                    value={price}
                    onChange={(event) => {
                        const value = event.target.value;
                        if (/^\d*\.?\d{0,2}$/.test(value) || value === "") {
                            onChange("price", value);
                        }
                    }}
                />
            </span>
        </div>
    )
}