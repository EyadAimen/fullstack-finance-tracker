type props = {
    text: string
}

function EmptyComponent({ text }: props) {
    return (
        <div style={{
            height: "100vh",
            width: "100vw",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
        }}>
            <h2 className="header">{text}</h2>
        </div>
    );
}

export default EmptyComponent;