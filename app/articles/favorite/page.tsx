import FavoriteArticle from './FavoriteArticle';

export default async function Favorite() {
	const res = await fetch('https://jsonplaceholder.typicode.com/posts');

	const data = await res.json();

	return (
		<>
			<FavoriteArticle id={1} />
			<FavoriteArticle id={15} />
			<FavoriteArticle id={9} />
		</>
	);
}
