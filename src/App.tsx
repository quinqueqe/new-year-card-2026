import Snow from './components/Snow'
import Hero from './components/Hero'
import Gifts from './components/Gifts'
import Footer from './components/Footer'

export default function App() {
	return (
		<>
			<Snow />
			<div className='app'>
				<Hero />
				<main>
					<Gifts />
				</main>
				<Footer />
			</div>
		</>
	)
}
