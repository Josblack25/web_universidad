import React from 'react'
import styles from './button.module.css';
import { arrowRight } from '../../../assets/index'

export default function Button({
    label,
    variant = 'primary', 
    size = 'md',

}) {
    return (
        <button
            className={`${styles.btn} ${styles[`btn--${variant}`]} ${styles[`btn--${size}`]}`}
        >
            <span>{label}</span>
            <img src={arrowRight} alt="icon" />
        </button>
    );
}