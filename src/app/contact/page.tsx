import styles from "../info.module.css";

export const metadata = {
    title: "Contact Us | SNEAK N'WEAR",
    description: "Get in touch with the Sneaknwear support team.",
};

export default function ContactPage() {
    return (
        <div className={styles.pageContainer}>
            <div className={styles.container}>
                <h1 className={styles.title}>Contact Us</h1>
                <p className={styles.subtitle}>Have a question, concern, or just want to talk sneakers? Reach out to our team.</p>

                <div className={styles.contentBlock}>
                    <h2 className={styles.heading}>Customer Support</h2>
                    <p className={styles.text}>
                        Our dedicated support team is available Monday through Friday, 9:00 AM to 6:00 PM (IST). We aim to respond to all inquiries within 24 hours.
                    </p>
                    <p className={styles.text}>
                        <strong>Email:</strong> support@sneaknwear.com<br />
                        <strong>Phone:</strong> +91 (800) SNEAKER
                    </p>
                </div>

                <div className={styles.contentBlock}>
                    <form className={styles.contactForm}>
                        <div className={styles.formGroup}>
                            <label htmlFor="name" className={styles.label}>Full Name</label>
                            <input type="text" id="name" className={styles.input} placeholder="John Doe" required />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="email" className={styles.label}>Email Address</label>
                            <input type="email" id="email" className={styles.input} placeholder="john@example.com" required />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="orderNum" className={styles.label}>Order Number (Optional)</label>
                            <input type="text" id="orderNum" className={styles.input} placeholder="#ORD-XXXX-XX" />
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="message" className={styles.label}>Your Message</label>
                            <textarea id="message" className={styles.textarea} placeholder="How can we help you today?" required></textarea>
                        </div>

                        <button type="button" className={styles.submitBtn}>Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
}
