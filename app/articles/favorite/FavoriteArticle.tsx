interface FavoriteArticleProps {
	id: number;
}

export default async function FavoriteArticle({ id }: FavoriteArticleProps) {
	const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);

	const data = await res.json();

	return (
		<>
			<p className="text-white">Вивід:{data.title}</p>
		</>
	);
}
