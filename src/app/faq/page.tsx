import styles from "../info.module.css";

export const metadata = {
    title: "FAQ | SNEAK N'WEAR",
    description: "Frequently asked questions about Sneaknwear products, sizing, and orders.",
};

export default function FAQPage() {
    return (
        <div className={styles.pageContainer}>
            <div className={styles.container}>
                <h1 className={styles.title}>Frequently Asked Questions</h1>
                <p className={styles.subtitle}>Everything you need to know about shopping with SNEAK N'WEAR.</p>

                <div className={styles.contentBlock}>
                    <h2 className={styles.heading}>Are your products authentic?</h2>
                    <p className={styles.text}>
                        Yes, absolutely. <strong>Every sneaker and apparel item</strong> sold on SNEAK N'WEAR is guaranteed 100% authentic. We meticulously source our inventory directly from brands and authorized premium retailers to ensure you only get genuine heat.
                    </p>
                </div>

                <div className={styles.contentBlock}>
                    <h2 className={styles.heading}>How does sizing work?</h2>
                    <p className={styles.text}>
                        Our sneakers are listed in universal UK sizing to provide standard reference points. Generally, performance sneakers run true-to-size, while certain luxury silhouettes might fit slightly larger. If a specific shoe has known sizing quirks, we will note it in the product description.
                    </p>
                </div>

                <div className={styles.contentBlock}>
                    <h2 className={styles.heading}>Do you restock sold-out items?</h2>
                    <p className={styles.text}>
                        For highly sought-after, limited-edition releases (like specific collabs), we rarely receive restocks once they sell out. However, our core classic lines and performance models are restocked regularly. We highly recommend subscribing to our newsletter so you are alerted the minute a drop goes live.
                    </p>
                </div>

                <div className={styles.contentBlock}>
                    <h2 className={styles.heading}>Can I modify or cancel my order?</h2>
                    <p className={styles.text}>
                        We pride ourselves on rapid fulfillment. Because our warehouse team begins processing orders immediately, we cannot guarantee cancellations or modifications once an order is placed. If you notice an error immediately after ordering, please reach out to our support team and we will do our best to intervene.
                    </p>
                </div>
            </div>
        </div>
    );
}
