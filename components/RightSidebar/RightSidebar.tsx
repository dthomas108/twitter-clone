import { FaSearch } from 'react-icons/fa';
import styles from './RightSidebar.module.scss'
import Link from 'next/link';

const RightSidebar = () =>{
    return (
        <div className={styles.rightSidebar}>
            <div className={styles.searchBar}>
                <FaSearch className={styles.searchIcon}/>
                <input type="text" placeholder='search' className={styles.searchInput} />
            </div>
            <div className={styles.upgradeBanner}>
                <div className={styles.upgradeContent}>
                    <h2>Upgrade to Premium+</h2>
                    <p>Enjoy additional benefits, zero ads, and the largest reply prioritization.</p>
                    <button className={styles.upgradeButton}>Upgrade to Premium</button>
                </div>
            </div>
            <div className={styles.trending}>
                <h2>Explore <span className={styles.betaTag}>Beta</span></h2>
                <ul className={styles.trendingList}>
                    <li>
                        <div className={styles.trendInfo}>
                            <span>CSS · 1 hour ago</span>
                            <h3>
                                Developer spends 4 hours centering a div, finally gives up.
                            </h3>
                        </div>
                    </li>
                    <li>
                        <div className={styles.trendInfo}>
                            <span>CSS · 2 hours ago</span>
                            <h3>
                                Semicolon (U+003B) &#59; <br></br>
                                Erotimatiko (U+037E) &#894;
                            </h3>
                        </div>
                    </li>
                    <li>
                        <div className={styles.trendInfo}>
                            <span>CSS · 3 hours ago</span>
                            <h3>
                                JavaScript once again proving it is lawless. Js bows to no man.
                            </h3>
                        </div>
                    </li>
                    <li>
                        <div className={styles.trendInfo}>
                            <span>CSS · 4 hours ago</span>
                            <h3>
                                Working on centering this div 😫
                            </h3>
                        </div>
                    </li>
                </ul>
                <Link href="#showmore" className={styles.showMore}>Show More</Link>
            </div>
            <div className={styles.whoToFollow}>
                <h2>Who to follow</h2>
                <ul className={styles.followList}>
                    <li>
                        <div className={styles.userInfo}>
                            <img src="http://randomuser.me/api/portraits/men/26.jpg" alt="Justin Wu" />
                        </div>
                            <div>
                            <h3>Justin Wu</h3>
                            <span>@jay_woo</span>
                        </div>
                    <button className={styles.followButton}>Follow</button>
                    </li><li>
                        <div className={styles.userInfo}>
                            <img src="http://randomuser.me/api/portraits/men/6.jpg" alt="Eddie" />
                        </div>
                        <div>
                            <h3>Eddie</h3>
                            <span>@easypeasy</span>
                        </div>
                    <button className={styles.followButton}>Follow</button>
                    </li><li>
                        <div className={styles.userInfo}>
                            <img src="http://randomuser.me/api/portraits/women/26.jpg" alt="Brittany Ryker" />
                        </div>
                        <div>
                            <h3>Brittany Ryker</h3>
                            <span>@b_ryke_there</span>
                        </div>
                    <button className={styles.followButton}>Follow</button>
                    </li>
                </ul>
                <Link href="#showMore" className={styles.showMore}>Show more</Link>
            </div>
            <div className={styles.footerLinks}>
                <Link href="#TermsOfService">Terms of Service</Link> · <Link href="#PrivacyPolicy">Privacy Policy</Link> · {" "}<Link href="#CookiePolicy">Cookie Policy</Link> · <Link href="#Accessibility">Accessibility</Link> · {" "}<Link href="#AdsInfo">Ads info</Link> · <Link href="#More">More...</Link>
                <p>&copy; 2026 Twitter Corp.</p>
            </div>
        </div>
    )
}

export default RightSidebar;