import { useState } from "react";

export const Switch = () => {
    const [value, setValue] = useState(40);

    return (
        <>
            <div className="switch">
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="33"
                    height="43"
                    viewBox="0 0 33 43"
                    fill="none"
                >
                    <rect
                        x="31.5"
                        y="41.5"
                        width="30"
                        height="40"
                        rx="3.5"
                        transform="rotate(180 31.5 41.5)"
                        fill="#F5C352"
                        fillOpacity="0.8"
                        stroke="black"
                        strokeWidth="3"
                    />
                    <path
                        d="M8.86585 20.8958V35C8.86585 35.5523 9.31356 36 9.86585 36H23.8263C24.3763 36 24.823 35.5559 24.8263 35.006L24.9108 20.8958H8.86585Z"
                        fill="#D9D9D9"
                    />
                    <path
                        d="M25 6L21 10L24.9108 20.8958L25 6Z"
                        fill="#D9D9D9"
                    />
                    <path
                        d="M24.5609 6H9.43183C9.11276 6 8.81285 6.15226 8.62455 6.40984L6 10L21 10L25 6H24.5609Z"
                        fill="#D9D9D9"
                    />
                    <path
                        d="M21 10L6 10L8.86585 20.8958H24.9108L21 10Z"
                        fill="#D9D9D9"
                    />
                    <path
                        d="M8.86585 20.8958V35C8.86585 35.5523 9.31356 36 9.86585 36H23.8263C24.3763 36 24.823 35.5559 24.8263 35.006L24.9108 20.8958M8.86585 20.8958H24.9108M8.86585 20.8958L6 10M25 6H24.5609H9.43183C9.11276 6 8.81285 6.15226 8.62455 6.40984L6 10M25 6L21 10M25 6L24.9108 20.8958M21 10L6 10M21 10L24.9108 20.8958"
                        stroke="black"
                        strokeWidth="2"
                    />
                </svg>
            </div>
            <label className="switch">
                <input type="checkbox" />
                <span className="slider"></span>
            </label>
        </>
    );
};

export default Switch;
