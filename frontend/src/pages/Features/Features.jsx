import React from 'react'
import FeaturesHero from '../../components/Features/FeaturesHero'
import Header from '../../Layouts/Header'
import Footer from '../../Layouts/Footer'
import UnifiedWorkspace from '../../components/Features/UnifiedWorkspace'
import LiteratureManagement from '../../components/Features/LiteratureManagement'

const Features = () => {
    return (
        <>
            <Header />
            <FeaturesHero />
            <UnifiedWorkspace/>
            <LiteratureManagement/>
            <Footer />
        </>
    )
}

export default Features