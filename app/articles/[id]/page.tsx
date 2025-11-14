export async function generateStaticParams() {
	return Array.from({ length: 10 }, (_, i) => ({
		id: String(i + 1),
	}));
}

interface PageProps {
	params: Promise<{ id: string }>;
}

export default async function Page({ params }: PageProps) {
	const { id } = await params;

	const postRes = await fetch(
		`https://jsonplaceholder.typicode.com/posts/${id}`,
	);
	const post = await postRes.json();

	const commentsRes = await fetch(
		`https://jsonplaceholder.typicode.com/posts/${id}/comments`,
	);
	const comments = await commentsRes.json();

	return (
		<div className="text-white p-6 space-y-6">
			<h1 className="text-3xl font-bold">Стаття #{id}</h1>

			<div className="bg-gray-800 p-4 rounded-lg">
				<h2 className="text-xl font-semibold mb-2">{post.title}</h2>
				<p>{post.body}</p>
			</div>

			<h2 className="text-2xl font-bold mt-6">Коментарі:</h2>

			<div className="space-y-4">
				{comments.map((c: any) => (
					<div
						key={c.id}
						className="border border-gray-600 p-3 rounded-lg bg-gray-900"
					>
						<p className="font-semibold text-blue-300">{c.name}</p>
						<p className="text-gray-300">{c.body}</p>
						<p className="text-gray-500 text-sm">
							Автор: {c.email}
						</p>
					</div>
				))}
			</div>
		</div>
	);
}
