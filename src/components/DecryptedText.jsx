import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

/**
 * DecryptedText
 *
 * A component that animates text by decrypting it character by character.
 *
 * Props:
 * - text: The text to display.
 * - speed: Time in ms between each iteration.
 * - maxIterations: Max times a character scrambles before revealing.
 * - characters: String of characters to use for scrambling.
 * - className: Class for the revealed (final) text.
 * - encryptedClassName: Class for the encrypted (scrambling) text.
 * - parentClassName: Class for the container span.
 * - animateOn: 'hover' | 'view' | 'always'
 * - revealDirection: 'start' | 'end' | 'center' (currently supports start/random logic)
 */
const DecryptedText = ({
    text = '',
    speed = 50,
    maxIterations = 10,
    characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+',
    className = '',
    parentClassName = '',
    encryptedClassName = '',
    animateOn = 'hover',
    revealDirection = 'start',
}) => {
    const [displayText, setDisplayText] = useState(text);
    const [isScrambling, setIsScrambling] = useState(false);
    const [revealedIndices, setRevealedIndices] = useState(() => new Set());
    const containerRef = useRef(null);
    const isInView = useInView(containerRef, { once: true, margin: "-50px" });
    const hasAnimatedRef = useRef(false);

    const revealOrder = useMemo(() => {
        const indices = text.split('').map((_, index) => index);

        switch (revealDirection) {
            case 'end':
                return indices.reverse();
            case 'center': {
                const middle = (indices.length - 1) / 2;
                return [...indices].sort((a, b) => {
                    const distanceA = Math.abs(a - middle);
                    const distanceB = Math.abs(b - middle);
                    return distanceA - distanceB || a - b;
                });
            }
            case 'start':
            default:
                return indices;
        }
    }, [text, revealDirection]);

    useEffect(() => {
        setDisplayText(text);
        setRevealedIndices(new Set());
        setIsScrambling(false);
        hasAnimatedRef.current = false;
    }, [text]);

    useEffect(() => {
        if (!isScrambling) {
            return undefined;
        }

        let currentIteration = 0;
        let revealCount = 0;
        const totalChars = revealOrder.length;
        const safeCharacters = characters.length > 0 ? characters : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        const totalIterations = Math.max(maxIterations, totalChars, 1);

        const interval = setInterval(() => {
            currentIteration += 1;

            const nextRevealCount = Math.min(
                totalChars,
                Math.floor((currentIteration / totalIterations) * totalChars)
            );

            if (nextRevealCount !== revealCount) {
                revealCount = nextRevealCount;
                setRevealedIndices(new Set(revealOrder.slice(0, revealCount)));
            }

            setDisplayText(() => {
                const revealedSet = new Set(revealOrder.slice(0, revealCount));

                return text
                    .split('')
                    .map((char, index) => {
                        if (char === ' ' || revealedSet.has(index)) {
                            return char;
                        }

                        return safeCharacters[Math.floor(Math.random() * safeCharacters.length)];
                    })
                    .join('');
            });

            if (currentIteration >= totalIterations) {
                setRevealedIndices(new Set(revealOrder));
                setDisplayText(text);
                setIsScrambling(false);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [characters, isScrambling, maxIterations, revealOrder, speed, text]);

    useEffect(() => {
        if (animateOn === "view" && isInView && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            startAnimation();
        } else if (animateOn === "always" && !hasAnimatedRef.current) {
            hasAnimatedRef.current = true;
            startAnimation();
        }
    }, [isInView, animateOn]);

    const startAnimation = () => {
        if (!text) {
            return;
        }

        setIsScrambling(true);
        setRevealedIndices(new Set());
    };

    const handleMouseEnter = () => {
        if (animateOn === "hover" && !isScrambling) {
            startAnimation();
        }
    };

    return (
        <span
            ref={containerRef}
            className={`inline-block whitespace-pre-wrap ${parentClassName}`}
            onMouseEnter={handleMouseEnter}
        >
            {displayText.split('').map((char, index) => {
                const isRevealed = revealedIndices.has(index);
                return (
                    <span
                        key={index}
                        className={isRevealed ? className : encryptedClassName}
                    >
                        {char}
                    </span>
                );
            })}
        </span>
    );
};

export default DecryptedText;
