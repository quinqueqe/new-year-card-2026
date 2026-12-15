import { useEffect, useState } from 'react'
import './Countdown.scss'

type TimeLeft = {
	days: number
	hours: number
	minutes: number
	seconds: number
}

function getTarget() {
	const now = new Date()
	return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0)
}

function calcLeft(): TimeLeft {
	const diff = getTarget().getTime() - Date.now()
	const total = Math.max(0, diff)
	return {
		days: Math.floor(total / 86400000),
		hours: Math.floor((total / 3600000) % 24),
		minutes: Math.floor((total / 60000) % 60),
		seconds: Math.floor((total / 1000) % 60),
	}
}

function Digits({ value }: { value: number }) {
	const str = String(value).padStart(2, '0')
	return (
		<span className='digits'>
			{str.split('').map((d, i) => (
				<span key={i} className='digits__card'>
					{d}
				</span>
			))}
		</span>
	)
}

export default function Countdown() {
	const [left, setLeft] = useState<TimeLeft>(calcLeft())

	useEffect(() => {
		const id = setInterval(() => setLeft(calcLeft()), 1000)
		return () => clearInterval(id)
	}, [])

	return (
		<div className='countdown'>
			<div className='countdown__item'>
				<Digits value={left.days} />
				<span className='countdown__label'>дней</span>
			</div>
			<div className='countdown__item'>
				<Digits value={left.hours} />
				<span className='countdown__label'>часов</span>
			</div>
			<div className='countdown__item'>
				<Digits value={left.minutes} />
				<span className='countdown__label'>минут</span>
			</div>
			<div className='countdown__item'>
				<Digits value={left.seconds} />
				<span className='countdown__label'>секунд</span>
			</div>
		</div>
	)
}
