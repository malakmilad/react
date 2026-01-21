//*function based component
const Product = () => {

    const PRODUCTS = [
        { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
        { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
        { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
        { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
        { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
        { category: "Vegetables", price: "$1", stocked: true, name: "Peas" }
    ];
    function stocked({ product }) {
        const name = product.stocked ? product.name :
            <span style={{ color: 'red' }}>
                {product.name}
            </span>;

        return (
            <ul>
                <li>{name}</li>
                <li>{product.price}</li>
            </ul>
        );
    }

    return (
        <ul>
            {PRODUCTS.map((product, index) => (
                <li key={index}>
                    if({product.stocked}){
                        <p> {product.name}</p>
                    }else{
                        <p className="text-danger"> {product.name}</p>
                    }
                    <span>
                        {product.price}</span> </li>
            ))}
        </ul>
    );
}
export default Product;