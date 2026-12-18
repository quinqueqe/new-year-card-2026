import { useState } from 'react'
import Countdown from '../Countdown'
import './Hero.scss'

export default function Hero() {
	const [warm, setWarm] = useState(false)

	return (
		<section className={`hero ${warm ? 'hero--warm' : ''}`}>
			<div className='hero__container container'>
				<span className='hero__badge'>2027 уже близко</span>
				<h1 className='hero__title'>
					С Новым <span className='hero__accent'>2027</span> годом!
				</h1>
				<p className='hero__subtitle'>
					Открытка-поздравление. Жми кнопки, зажигай огни и открывай подарки.
				</p>

				<Countdown />

				<button className='hero__toggle' onClick={() => setWarm(v => !v)}>
					{warm ? 'Холодный режим' : 'Теплый режим'}
				</button>
			</div>
		</section>
	)
}
