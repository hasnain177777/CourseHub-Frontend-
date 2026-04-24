function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid #ddd",
        padding: "16px",
        textAlign: "center",
        backgroundColor: "#fafafa",
      }}
    >
      <p>© {new Date().getFullYear()} CourseHub. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
