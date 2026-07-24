function SkillList() {

    const Skills = ['MySQL', 'HTML', 'React', 'JavaScript', 'Java'];

    return (
        <div>
            <h2>My Skills:</h2>
            <p>
                <ul>
                    <li>{Skills[0]}</li>
                    <li>{Skills[1]}</li>
                    <li>{Skills[2]}</li>
                    <li>{Skills[3]}</li>
                    <li>{Skills[4]}</li>
                </ul>
            </p>
        </div>
    );
}

export default SkillList
