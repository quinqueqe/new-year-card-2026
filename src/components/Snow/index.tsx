import './Snow.scss'

const flakes = Array.from({ length: 40 }, (_, i) => ({
	id: i,
	left: Math.random() * 100,
	top: Math.random() * 100,
	size: 4 + Math.random() * 8,
}))

export default function Snow() {
	return (
		<div className='snow' aria-hidden='true'>
			{flakes.map(f => (
				<span
					key={f.id}
					className='snow__flake'
					style={{
						left: `${f.left}%`,
						top: `${f.top}%`,
						width: `${f.size}px`,
						height: `${f.size}px`,
					}}
				/>
			))}
		</div>
	)
}
