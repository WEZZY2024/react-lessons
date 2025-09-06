
const user = {
    name:'wezzy',
    imageSize : 90

}

const products = [
    {title : 'cabbage' , id : 1},
    {title : 'beans', id : 2},
    {title : 'apples', id : 3},
];


export default function Profile() {

    const listItems = products.map(product =>

        <li key={product.id}>
            {product.title}
        </li>


    );
    return (
        <>
        <h1>{user.name}</h1>


            <ul>{listItems}</ul>
        </>
    )

}
