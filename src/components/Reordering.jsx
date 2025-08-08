"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Reordering() {
    const [order, setOrder] = useState(initialOrder);
    const { li: MotionLi } = motion;

    useEffect(() => {
        const timeout = setTimeout(() => setOrder(shuffle(order)), 1000);
        return () => clearTimeout(timeout);
    }, [order]);

    return (
        <ul style={container}>
            {order.map(({ id, color }) => (
                <motion.li
                    key={id}
                    layout
                    transition={spring}
                    style={{ ...item, backgroundColor: color }}
                />
            ))}
        </ul>
    );
}

const initialOrder = [
    { id: 1, color: "#28ceae" },
    { id: 2, color: "#16816b" },
    { id: 3, color: "#116151" },
    { id: 4, color: "#064236" },
];

function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
}

const spring = {
    type: "spring",
    damping: 20,
    stiffness: 300,
};

const container = {
    listStyle: "none",
    padding: 0,
    margin: 0,
    position: "relative",
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
    width: 120,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
};

const item = {
    width: 40,
    height: 40,
    borderRadius: "5px",
};
