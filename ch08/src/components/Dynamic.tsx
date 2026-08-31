import type React from "react";
import useInputEx from "../hooks/useInputEx";
export default function Dynamic() {
    const {
        value: name, errror: nameError,
        onChange: handleNameChange, validate: validateName
    } = useInputEx<string>({
        initialValue: '',
        validateFn: (v) => {
            if (!v) return '이름은 필수 입니다';
            return undefined;
        }
    })

    const {
        value: email, errror: emailError,
        onChange: handleEmailChange, validate: validateEmail
    } = useInputEx<string>({
        initialValue: '',
        validateFn: (v) => {
            if (!v.includes('@')) return '올바른 이메일을 입력하세요';
            return undefined;
        }
    })
    const {
        value: isAgreed, errror: isAgreedError,
        onChange: handleAgreedChange, validate: validateAgreed
    } = useInputEx<boolean>({
        initialValue: false,
        validateFn: (v) => {
            if (!v) return '약관에 동의해야 합니다';
            return undefined;
        },
        type: 'checkbox'
    })
    const {
        value: gender, errror: genderError,
        onChange: handleGenderChange, validate: validateGender
    } = useInputEx<string>({
        initialValue: 'male',
        validateFn: (v) => {
            if (!v) return '성별을 선택하세요';
            return '';
        },
        type: 'radio'
    })
    const {
        value: phone, errror: phoneError,
        onChange: handlePhoneChange, validate: validatePhone
    } = useInputEx<string>({
        initialValue: '',
        validateFn: (v) => {
            if (!v.match(/^\d{11}$/)) return '전화번호는 11자리 입니다';
            return undefined;
        }
    })
    const {
        value: lang, errror: langError,
        onChange: handleLangChange, validate: validateLang
    } = useInputEx<string>({
        initialValue: '',
        validateFn: (v) => {
            if (!v) return '좋아하는 언어를 선택하세요';
            return '';
        },
        type: 'radio'
    })

    const {
        value: skills, errror: skillsError,
        onChange: handleSkillsChange, validate: validateSkills
    } = useInputEx<string[]>({
        initialValue:[],
        validateFn:(v)=>
            v.length === 0
        ?'하나 이상 선택해주세요' : undefined,
        type : 'checkbox'
    })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateName() && validateEmail() && validatePhone() && validateAgreed() && validateGender() && validateLang() && validateSkills()){
            console.log('폼제출', { name, email, phone, isAgreed, gender, lang, skills })
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">이름: </label>
                <input type="text" value={name} onChange={handleNameChange} id="name" />
                {nameError && <p>{nameError}</p>}
            </div>
            <div>
                <label htmlFor="email">이메일: </label>
                <input type="email" value={email} onChange={handleEmailChange} id="email" />
                {emailError && <p>{emailError}</p>}
            </div>

            <div>
                <label htmlFor="phone">전화번호: </label>
                <input type="" value={phone} onChange={handlePhoneChange} id="phone" />
                {phoneError && <p>{phoneError}</p>}
            </div>

            <div>
                <label>
                    <input type="checkbox" checked={isAgreed} onChange={handleAgreedChange} />
                    동의합니다
                </label>
                {isAgreedError && <p>{isAgreedError}</p>}
            </div>
            <div>
                <h3>성별 : </h3>
                <label>
                    <input type="radio" name="gender" value='male'
                        checked={gender === 'male'} onChange={handleGenderChange} />
                    남성
                </label>
                <label>
                    <input type="radio" name="gender" value='female'
                        checked={gender === 'female'} onChange={handleGenderChange} />
                    여성
                </label>
                {genderError && <p>{genderError}</p>}
            </div>
            <div>
                <h3>언어 : </h3>
                <label>
                    <input type="radio" name="lang" value='html'
                        checked={lang === 'html'} onChange={handleLangChange} />
                    html
                </label>
                <label>
                    <input type="radio" name="lang" value='css'
                        checked={lang === 'css'} onChange={handleLangChange} />
                    css
                </label>
                <label>
                    <input type="radio" name="lang" value='javascript'
                        checked={lang === 'javascript'} onChange={handleLangChange} />
                    javascript
                </label>
                {langError && <p>{langError}</p>}
            </div>
            <div>
                <h3>스킬 체크박스</h3>
                <label>
                    <input type="checkbox" value={'figma'} checked={skills.includes('figma')} onChange={handleSkillsChange}/>figma
                </label>
                <label>
                    <input type="checkbox" value={'potoshop'} checked={skills.includes('potoshop')} onChange={handleSkillsChange}/>potoshop
                </label>
                <label>
                    <input type="checkbox" value={'illust'} checked={skills.includes('illust')} onChange={handleSkillsChange}/>illust
                </label>
                {skillsError && <p>{skillsError}</p>}
            </div>
            <button type="submit">전송</button>
        </form>
    )
}