import styles from "../info.module.css";

export const metadata = {
    title: "Shipping Policy | SNEAK N'WEAR",
    description: "Details regarding shipping times, costs, and international delivery.",
};

export default function ShippingPage() {
    return (
        <div className={styles.pageContainer}>
            <div className={styles.container}>
                <h1 className={styles.title}>Shipping Policy</h1>
                <p className={styles.subtitle}>Fast, secure domestic and international delivery details.</p>

                <div className={styles.contentBlock}>
                    <h2 className={styles.heading}>Processing Time</h2>
                    <p className={styles.text}>
                        All orders are subject to a processing period before shipment. Most orders are processed within <strong>1-2 business days</strong>. During high-volume release events or holidays, processing may take up to 4 business days. You will receive a tracking link via email the moment your order leaves our facility.
                    </p>
                </div>

                <div className={styles.contentBlock}>
                    <h2 className={styles.heading}>Domestic Shipping (India)</h2>
                    <p className={styles.text}>
                        We offer the following domestic shipping options:
                    </p>
                    <p className={styles.text}>
                        • <strong>Standard Shipping (3-5 Business Days):</strong> ₹150 or FREE on orders over ₹10,000.
                        <br />
                        • <strong>Express Shipping (1-2 Business Days):</strong> ₹400.
                    </p>
                </div>

                <div className={styles.contentBlock}>
                    <h2 className={styles.heading}>International Shipping</h2>
                    <p className={styles.text}>
                        We ship worldwide! International shipping rates and estimated delivery times calculate dynamically at checkout based on your destination country and preferred carrier.
                    </p>
                    <p className={styles.text}>
                        <em>Please note: International customers are solely responsible for any customs duties, import taxes, or local clearance fees levied by the destination country's government.</em>
                    </p>
                </div>
            </div>
        </div>
    );
}
