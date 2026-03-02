import styles from "../info.module.css";

export const metadata = {
    title: "Returns & Exchanges | SNEAK N'WEAR",
    description: "Our policy on returns and exchanges for Sneaknwear purchases.",
};

export default function ReturnsPage() {
    return (
        <div className={styles.pageContainer}>
            <div className={styles.container}>
                <h1 className={styles.title}>Returns & Exchanges</h1>
                <p className={styles.subtitle}>We want you to be completely satisfied with your purchase.</p>

                <div className={styles.contentBlock}>
                    <h2 className={styles.heading}>30-Day Return Policy</h2>
                    <p className={styles.text}>
                        We accept returns and exchanges on all eligible products within <strong>30 days of the original delivery date</strong>. Items must be returned unworn, unwashed, undamaged, unused, and with all original tags and packaging intact.
                    </p>
                </div>

                <div className={styles.contentBlock}>
                    <h2 className={styles.heading}>Non-Returnable Items</h2>
                    <p className={styles.text}>
                        For hygiene and product integrity reasons, we cannot accept returns on certain items including <strong>socks, underwear, limited-edition hype drops, and mystery boxes</strong>. Final sale items are explicitly marked on their product pages.
                    </p>
                </div>

                <div className={styles.contentBlock}>
                    <h2 className={styles.heading}>Return Process</h2>
                    <p className={styles.text}>
                        1. Navigate to your Account Dashboard and select the order containing the item you wish to return.
                        <br />
                        2. Click "Initiate Return" and follow the prompts to generate a prepaid shipping label.
                        <br />
                        3. Securely pack the item in its original shoebox, then place that shoebox inside a secondary shipping box to prevent damage in transit.
                        <br />
                        4. Drop the package off at your nearest authorized carrier location.
                    </p>
                </div>

                <div className={styles.contentBlock}>
                    <h2 className={styles.heading}>Refunds</h2>
                    <p className={styles.text}>
                        Once our warehouse receives and inspects your returned item (usually within 3-5 business days of delivery), we will process your refund to the original payment method. Please allow an additional 5-7 business days for the funds to appear on your bank statement. Return shipping costs ($8) will be deducted from the total refund amount.
                    </p>
                </div>
            </div>
        </div>
    );
}
