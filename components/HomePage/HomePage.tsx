'use client'

import RightSidebar from '../RightSidebar';
import LeftSidebar from '../LeftSidebar';
import MainContent from '@/components/MainContent';
import styles from './HomePage.module.scss';

const HomePage = () => {
return (
    <div className={styles.container}>
        <LeftSidebar avatarUrl={'https://image2url.com/r2/default/images/1770529600119-76789a82-9a55-4c6a-b008-c2eb80cf00b4.jpg'} />
        <MainContent/>
        <RightSidebar />
    </div>
    )
}

export default HomePage;
