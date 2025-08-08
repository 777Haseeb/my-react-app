function Footer () {
    return (
        <div style= {styles.footer}>
            <p>&copy; 2025 MyShop. All rights reserved.</p>
        </div>
    );
}
const styles = {
    footer: {
        marginTop: "30px",
        padding: "20px" ,
        textAlign: "center",
        backgroundColor: "#f1f1f1",
        borderTop: "1px solid #ccc",
        color: "#333",
    },
};
export default Footer;