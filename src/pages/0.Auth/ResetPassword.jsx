// UMI Reset Password Page (opened from the emailed link: /reset-password?token=...)
import React, { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Formik, Form, Field, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import { Eye, EyeOff } from 'lucide-react'
import apiRequest from '../../utils/apiRequestUrl'

// Mirrors the server's rules (studentPasswordResetController.passwordProblem); the server has the final say
const validationSchema = Yup.object({
  newPassword: Yup.string()
    .min(8, 'At least 8 characters')
    .max(128, 'At most 128 characters')
    .matches(/[A-Za-z]/, 'Include at least one letter')
    .matches(/[0-9]/, 'Include at least one number')
    .required('Enter a new password'),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('newPassword')], 'Passwords do not match')
    .required('Confirm your new password'),
})

const ResetPassword = () => {
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token') || ''
  const [done, setDone] = useState(null)
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <img src="/Logo%20main.png" alt="UMI Logo" className="w-56 mb-2" />
      <div className="font-semibold text-[#23408e] mb-8 text-base tracking-wide">UGANDA MANAGEMENT INSTITUTE</div>
      <div className="bg-white rounded-2xl shadow-md p-10 w-full max-w-[420px]">
        <h2 className="text-center mb-3 text-2xl font-bold">Choose a New Password</h2>

        {!token ? (
          <div className="text-center">
            <p className="text-gray-700 mb-6">This reset link is incomplete. Open the link from your email again, or request a new one.</p>
            <Link to="/forgot-password" className="text-[#23408e] font-medium hover:underline">Request a new link</Link>
          </div>
        ) : done ? (
          <div className="text-center">
            <p className="text-gray-700 mb-6">{done}</p>
            <Link
              to="/login"
              className="inline-block w-full bg-[#23408e] text-white rounded-md py-2 text-lg font-medium hover:bg-[#1a2e5c] transition-colors"
            >
              Sign in
            </Link>
          </div>
        ) : (
          <>
            <div className="text-center text-gray-600 text-sm mb-6">
              Use at least 8 characters with a letter and a number. Don&apos;t use your registration number.
              You&apos;ll be signed out on all other devices.
            </div>
            <Formik
              initialValues={{ newPassword: '', confirmPassword: '' }}
              validationSchema={validationSchema}
              onSubmit={async (values, { setSubmitting, setStatus }) => {
                setStatus(null)
                try {
                  const response = await apiRequest.post('/student/reset-password', { token, newPassword: values.newPassword })
                  setDone(response.data?.message || 'Your password has been changed.')
                } catch (error) {
                  setStatus(error?.response?.data?.message || 'Something went wrong. Please try again.')
                } finally {
                  setSubmitting(false)
                }
              }}
            >
              {({ isSubmitting, status }) => (
                <Form>
                  {['newPassword', 'confirmPassword'].map((name) => (
                    <div className="mb-4" key={name}>
                      <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
                        {name === 'newPassword' ? 'New password' : 'Confirm new password'}
                      </label>
                      <div className="relative">
                        <Field
                          id={name}
                          name={name}
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          className="w-full border border-gray-300 rounded-md px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-[#23408e]"
                        />
                        {name === 'newPassword' && (
                          <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-500"
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                          >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                          </button>
                        )}
                      </div>
                      <div className="text-red-500 text-xs mt-1 min-h-[18px]">
                        <ErrorMessage name={name} />
                      </div>
                    </div>
                  ))}
                  {status && (
                    <div className="text-red-600 text-sm mb-3">
                      {status}{' '}
                      {/expired|invalid/i.test(status) && (
                        <Link to="/forgot-password" className="font-medium underline">Request a new link</Link>
                      )}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-[#23408e] text-white rounded-md py-2 text-lg font-medium hover:bg-[#1a2e5c] transition-colors disabled:opacity-60"
                  >
                    {isSubmitting ? 'Saving...' : 'Change password'}
                  </button>
                </Form>
              )}
            </Formik>
          </>
        )}
      </div>
    </div>
  )
}

export default ResetPassword
