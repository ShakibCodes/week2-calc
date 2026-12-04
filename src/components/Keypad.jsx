import Button from "./Button";

export default function Keypad({onButtonClick}) {
    const keys = [
        "C", "DEL", "/",
        "7", "8", "9", "*",
        "4", "5", "6", "-",
        "1", "2", "3", "+",
        "0", ".", "="
    ];

    return (
        <div className="keypad">
            {keys.map((key) => (
                <Button
                    key={key}
                    label={key}
                    onClick={() => onButtonClick(key)}
                />
            ))}
        </div>
    );
}