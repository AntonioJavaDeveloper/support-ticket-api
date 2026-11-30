interface DatabaseConnection {
    initialize(): Promise<unknown>;
}

interface HttpApplication {
    listen(port: number, callback?: () => void): unknown;
}

interface StartApplicationOptions {
    dataSource: DatabaseConnection;
    app: HttpApplication;
    port: number;
}

async function startApplication({ dataSource, app, port }: StartApplicationOptions): Promise<void> {
    await dataSource.initialize();

    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}

export { startApplication };
