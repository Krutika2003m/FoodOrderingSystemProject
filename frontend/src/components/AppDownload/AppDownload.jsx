import React from "react";

const About = () => {
  return (
    <div style={styles.wrapper}>
      <div style={styles.container}>

        {/* Header Section */}
        <div style={styles.header}>
          <div style={styles.textSection}>
            <h1 style={styles.title}>About Us</h1>
            <p style={styles.subtitle}>
              A modern food ordering system built for speed, reliability, and
              seamless user experience.
            </p>
          </div>

          <div style={styles.imageSection}>
            <img
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
              alt="Food"
              style={styles.image}
            />
          </div>
        </div>

        {/* Content Section */}
        <div style={styles.section}>
          <h2 style={styles.heading}>Our Purpose</h2>
          <p style={styles.text}>
            We aim to simplify food ordering by connecting customers and
            restaurants through a fast, secure, and easy-to-use platform.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.heading}>What We Do</h2>
          <p style={styles.text}>
            Our system allows users to browse food items, place orders, and
            track deliveries efficiently with a smooth digital experience.
          </p>
        </div>

        <div style={styles.section}>
          <h2 style={styles.heading}>Our Vision</h2>
          <p style={styles.text}>
            To become a reliable and scalable food ordering platform that
            enhances customer satisfaction and restaurant efficiency.
          </p>
        </div>

       

      </div>
    </div>
  );
};

const styles = {
  wrapper: {
    minHeight: "100vh",
    backgroundColor: "#f4f6f8",
    display: "flex",
    justifyContent: "center",
    padding: "50px 20px",
    fontFamily: "Arial, sans-serif",
  },
  container: {
    maxWidth: "1000px",
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "12px",
    border: "1px solid #e6e6e6",
  },

  /* Header layout */
  header: {
    display: "flex",
    gap: "30px",
    alignItems: "center",
    marginBottom: "40px",
    flexWrap: "wrap",
  },
  textSection: {
    flex: 1,
  },
  imageSection: {
    flex: 1,
    textAlign: "center",
  },
  image: {
    width: "100%",
    maxWidth: "420px",
    height: "280px",
    objectFit: "cover",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },

  /* Text styles */
  title: {
    fontSize: "34px",
    fontWeight: "600",
    color: "#222",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "16px",
    color: "#555",
    lineHeight: "1.6",
  },

  section: {
    marginBottom: "25px",
  },
  heading: {
    fontSize: "18px",
    color: "#222",
    marginBottom: "8px",
  },
  text: {
    fontSize: "15px",
    color: "#666",
    lineHeight: "1.7",
  },

  footer: {
    marginTop: "40px",
    fontSize: "13px",
    color: "#888",
    textAlign: "center",
    borderTop: "1px solid #eee",
    paddingTop: "15px",
  },
};

export default About;