
import React, { useState } from "react";
import { motion } from "framer-motion";

const prizes = [
	{ name: "双面架", probability: 3, emoji: "📋" },
	{ name: "表情扇子", probability: 3, emoji: "🪭" },
	{ name: "龙图扇子", probability: 3, emoji: "🪭" },
	{ name: "表情包发卡", probability: 5, emoji: "🎁" },
	{ name: "小立牌", probability: 6, emoji: "🎁" },
	{ name: "便利贴", probability: 6, emoji: "🎁" },
	{ name: "篮球机", probability: 6, emoji: "🎁" },
	{ name: "粘粘手", probability: 8, emoji: "🎁" },
	{ name: "竹蜻蜓", probability: 10, emoji: "🎁" },
	{ name: "小饼干", probability: 15, emoji: "🎁" },
	{ name: "姑娘/小生，没有中奖，再接再厉哦", probability: 35, emoji: "🙈" },
];

// 根据概率生成奖品数组
const generatePrizeDeck = () => {
	const deck = [];
	prizes.forEach((prize) => {
		for (let i = 0; i < prize.probability; i++) {
			deck.push(prize);
		}
	});
	return deck;
};

const getRandomPrize = () => {
	const deck = generatePrizeDeck();
	return deck[Math.floor(Math.random() * deck.length)];
};

const generateCards = () => {
	return Array.from({ length: 9 }, () => getRandomPrize());
};

export default function App() {
	const [cards, setCards] = useState(generateCards());
	const [flippedIndex, setFlippedIndex] = useState(null);
	const [revealed, setRevealed] = useState(false);
	const [resetting, setResetting] = useState(false);

	const handleFlip = (index) => {
		if (revealed) return;
		setFlippedIndex(index);
		setRevealed(true);
	};

	const handleReset = () => {
		setResetting(true);
		setFlippedIndex(null);
		setRevealed(false);
		setCards(generateCards());

		setTimeout(() => {
			setResetting(false);
		}, 50);
	};

	return (
		<div style={{ textAlign: "center", padding: "20px" }}>
			<h1>🎯 翻牌抽奖（九宫格）</h1>
			<div
				style={{
					display: "grid",
					gridTemplateColumns: "repeat(3, 150px)",
					gridTemplateRows: "repeat(3, 200px)",
					gap: "20px",
					justifyContent: "center",
					margin: "0 auto",
					width: "max-content",
				}}
			>
				{cards.map((prize, index) => {
					const isFlipped = flippedIndex === index || (revealed && flippedIndex !== null);

					return (
						<motion.div
							key={index}
							onClick={() => handleFlip(index)}
							style={{
								perspective: "1000px",
								cursor: revealed ? "default" : "pointer",
							}}
						>
							<motion.div
								animate={{ rotateY: isFlipped ? 180 : 0 }}
								transition={resetting ? { duration: 0 } : { duration: 0.6 }}
								style={{
									width: "150px",
									height: "200px",
									position: "relative",
									transformStyle: "preserve-3d",
								}}
							>
								{/* 卡背 */}
								<div
									style={{
										position: "absolute",
										width: "100%",
										height: "100%",
										backfaceVisibility: "hidden",
										backgroundImage: "url('/images/back.png')",
										backgroundSize: "cover",
										borderRadius: "10px",
										boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
									}}
								></div>

								{/* 卡面 */}
								<div
									style={{
										position: "absolute",
										width: "100%",
										height: "100%",
										backgroundColor: "#fff",
										border: flippedIndex === index ? "4px solid gold" : "2px solid #ccc",
										borderRadius: "10px",
										boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
										transform: "rotateY(180deg)",
										backfaceVisibility: "hidden",
										display: "flex",
										flexDirection: "column",
										alignItems: "center",
										justifyContent: "center",
										fontSize: "18px",
										padding: "10px",
									}}
								>
									<span style={{ fontSize: "40px" }}>{prize.emoji}</span>
									<p>{prize.name}</p>
								</div>
							</motion.div>
						</motion.div>
					);
				})}
			</div>

			<button
				onClick={handleReset}
				style={{
					marginTop: "20px",
					padding: "10px 20px",
					fontSize: "16px",
					cursor: "pointer",
					borderRadius: "8px",
					border: "none",
					backgroundColor: "#007bff",
					color: "#fff",
				}}
			>
				🔄 重新抽奖
			</button>
		</div>
	);
}
