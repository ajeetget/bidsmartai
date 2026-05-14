'use client'
import styles from './tenderTable.module.scss'

const TenderTable = () => {
    return(
        <div  className={styles.tableScroll}>
            <table className={styles.tableScroll__govTable}>
                <thead>
                    <tr>
                    <th>Tender Title</th>
                    <th>Reference No</th>
                    <th>Tender Value</th>
                    <th>Closing Date</th>
                    <th>Bid Opening Date</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                    <td>Road Construction Work Bihar</td>
                    <td>BHAGALPUR-20</td>
                    <td>Tender value-20000</td>
                    <td>25-Feb-2026</td>
                    <td>25-Feb-2026</td>
                    </tr>

                    <tr>
                    <td>Bridge Construction Project</td>
                    <td>MGY-2025-22</td>
                    <td>28-Feb-2026</td>
                    <td>28-Feb-2026</td>
                    </tr>

                    <tr>
                    <td>NH Road Repair Work</td>
                    <td>NH-2026-04</td>
                    <td>05-Mar-2026</td>
                    <td>05-Mar-2026</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )
}

export default TenderTable;
