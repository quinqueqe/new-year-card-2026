import { useState } from 'react'
import './Gifts.scss'

const gifts = [
	{ id: 1, emoji: '🎁', text: 'Счастья в новом году!' },
	{ id: 2, emoji: '🎄', text: 'Пусть ёлка сияет ярко!' },
	{ id: 3, emoji: '❄', text: 'Снег приносит удачу!' },
	{ id: 4, emoji: '🥂', text: 'Бокал за новые мечты!' },
]

export default function Gifts() {
	const [opened, setOpened] = useState<number[]>([])

	const toggle = (id: number) => {
		setOpened(prev =>
			prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id],
		)
	}

	return (
		<section className='gifts'>
			<div className='gifts__container container'>
				<h2 className='gifts__title'>Открой подарки</h2>
				<div className='gifts__grid'>
					{gifts.map(g => {
						const isOpen = opened.includes(g.id)
						return (
							<button
								key={g.id}
								className={`gifts__item ${isOpen ? 'gifts__item--open' : ''}`}
								onClick={() => toggle(g.id)}
							>
								<span className='gifts__emoji'>{isOpen ? '✨' : g.emoji}</span>
								<span className='gifts__text'>
									{isOpen ? g.text : 'Нажми, чтобы открыть'}
								</span>
							</button>
						)
					})}
				</div>
			</div>
		</section>
	)
}
