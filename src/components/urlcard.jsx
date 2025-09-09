// urlcard.js
// Component to display each shortened URL with original URL and expiry

import React from "react";
import { Card, CardContent, Typography, Button, Box, Link } from "@mui/material";
import { Log } from "../api/logmiddleware";

function UrlCard({ data }) {
    const { shortcode, originalUrl, expiry } = data;

    const shortUrl = `${window.location.origin}/${shortcode}`;

    const handleCopy = () => {
        navigator.clipboard.writeText(shortUrl)
            .then(() => Log("frontend", "info", "urlcard", `Copied shortcode ${shortcode} to clipboard.`))
            .catch(err => Log("frontend", "warn", "urlcard", `Failed to copy shortcode ${shortcode}: ${err}`));
    };

    return (
        <Card sx={{ mb: 2 }}>
            <CardContent>
                <Typography variant="body1">
                    Original URL: <Link href={originalUrl} target="_blank" rel="noopener">{originalUrl}</Link>
                </Typography>
                <Typography variant="body1">
                    Short URL: <Link href={shortUrl} target="_blank" rel="noopener">{shortUrl}</Link>
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    Expiry: {new Date(expiry).toLocaleString()}
                </Typography>
                <Box sx={{ mt: 1 }}>
                    <Button variant="outlined" size="small" onClick={handleCopy}>
                        Copy
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
}

export default UrlCard;
